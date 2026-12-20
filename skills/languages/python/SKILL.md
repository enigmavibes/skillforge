---
name: python
description: Write idiomatic, typed, well-packaged modern Python 3.12+ with dataclasses, pathlib, context managers, pyproject and uv, ruff and pytest. Use when writing or reviewing Python code, setting up a Python project, adding type hints, packaging a library or CLI, or cleaning up scripts into maintainable modules.
license: MIT
metadata:
  title: Python
  topic: python
  tags: python, typing, pytest, ruff, uv, packaging, dataclasses
  version: 1.0.0
  author: enigmavibes
---

# Python

Write Python that reads like the language intends: explicit, flat, typed at the edges, tested, and packaged with a single `pyproject.toml`. Target Python 3.12+ unless the user's constraints say otherwise, use the standard library before reaching for a dependency, and let the tools (uv, ruff, a type checker, pytest) enforce the boring parts.

## When to use

- Writing a new module, script, CLI or library in Python.
- Reviewing Python for idiom, typing, error handling or structure.
- Setting up a project: layout, dependencies, lockfile, lint, format, tests.
- Turning a 500-line notebook or script into a maintainable package.
- Modernising old code (Python 2 idioms, `os.path`, `setup.py`, `requirements.txt` only).

## When not to use

- Data analysis/pandas modelling questions → use the data-ai skills; this skill covers the language and tooling.
- Shell glue of a few lines → `shell-scripting` may be simpler.
- Security review of a Python web app → `secure-coding` / `security-code-review`.

## Workflow

1. **Confirm the runtime.** Python version (`requires-python`), where it runs (CLI, service, Lambda, notebook), and whether it is an app or a published library.
2. **Set up the project with uv.** `uv init --package name` (src layout), `uv add httpx`, `uv add --dev pytest ruff mypy`. Commit `pyproject.toml` and `uv.lock`.
3. **Model data first.** `@dataclass(frozen=True, slots=True)` for internal records, Pydantic (or msgspec) only at I/O boundaries where you parse untrusted data.
4. **Write small functions with type hints** on every public signature; keep I/O at the edges and pure logic in the middle.
5. **Test with pytest** — fixtures, `parametrize`, `tmp_path`; aim at behaviour, not implementation.
6. **Run the gate:** `uv run ruff format`, `uv run ruff check --fix`, `uv run mypy src` (or pyright), `uv run pytest -q`. Wire the same commands into CI and pre-commit.

## Best practices

### Tooling and packaging

- **One `pyproject.toml` is the source of truth** for metadata, dependencies and tool config. No `setup.py`, no `setup.cfg`, no unpinned `requirements.txt` for apps.
- **Use uv** for environments, locking and running (`uv run`, `uvx ruff`). It is 10–100× faster than pip and produces a cross-platform lockfile. Poetry/PDM are acceptable if already in place.
- **Use the `src/` layout** for packages so tests import the installed package, not the working directory.
- **Ruff replaces flake8, isort, pyupgrade and black.** Enable at least `E, F, I, UP, B, SIM, RUF` and set `target-version` to your minimum Python.
- **Pin direct dependencies with ranges in libraries** (`httpx>=0.27`), exact via the lockfile in applications.

### Typing

- **Type every public function** and run a checker in CI (mypy `--strict` for new code, or pyright). Use modern syntax: `list[int]`, `str | None`, `type Alias = ...` (3.12), `def first[T](xs: list[T]) -> T` (PEP 695).
- **Accept abstract, return concrete.** Parameters: `Iterable[str]`, `Mapping[str, int]`, `Sequence`. Returns: `list`, `dict`.
- **Use `Protocol` for duck-typed interfaces** instead of abstract base classes when callers should not inherit.
- **Use `typing.Self`, `Literal`, `TypedDict`, `Final` and `@override`** where they make intent checkable.
- **Avoid `Any`;** prefer `object` when you truly accept anything and narrow with `isinstance`.

### Idioms

- **`pathlib.Path` over `os.path`.** `Path(...).read_text(encoding="utf-8")` — always pass `encoding`.
- **Context managers for every resource:** files, locks, DB connections, temporary dirs. Write your own with `contextlib.contextmanager`.
- **Comprehensions for simple transforms;** a plain loop when there is more than one condition or a side effect.
- **f-strings for formatting,** but `logger.info("user %s", user_id)` for logging (lazy, structured-friendly).
- **`enumerate`, `zip(strict=True)`, `itertools`, `functools.cache`** before hand-rolled index juggling.
- **No mutable default arguments.** `def f(items: list[str] | None = None)` then `items = items or []`.
- **`match` statements** for structural dispatch over shapes/tagged data, not as a replacement for a two-branch `if`.

### Errors and resources

- **Catch specific exceptions,** as narrowly as possible around the line that can fail. Never bare `except:`; `except Exception` only at process boundaries, where you log and re-raise or exit.
- **Chain exceptions:** `raise ConfigError("bad port") from err` keeps the cause.
- **Define a small exception hierarchy** per package (`class AppError(Exception)`) so callers can catch your errors only.
- **Use `ExceptionGroup`/`except*`** when running concurrent tasks with `asyncio.TaskGroup`.

### Concurrency and performance

- **Threads for I/O-bound blocking libraries, `asyncio` for many concurrent sockets, processes for CPU-bound work.** Free-threaded 3.13t builds exist but are still opt-in; do not assume them.
- **Use `asyncio.TaskGroup` and `asyncio.timeout()`** (3.11+) instead of bare `gather` with manual cancellation.
- **Measure before optimising:** `python -m cProfile`, `py-spy`, `timeit`. Often the fix is a better algorithm or a `set` lookup.

## Checklist

- [ ] `pyproject.toml` with `requires-python`, dependencies, and tool config; lockfile committed.
- [ ] src layout; package importable via `uv run`.
- [ ] Public functions typed; type checker passes in CI.
- [ ] `ruff format` and `ruff check` clean.
- [ ] No bare `except`, no mutable defaults, no `os.path` string juggling, explicit `encoding=`.
- [ ] Resources opened with `with`; no leaked files or connections.
- [ ] pytest suite with parametrised cases for edge inputs; runs in CI.
- [ ] Untrusted input parsed/validated at the boundary (Pydantic/msgspec or explicit checks).

## Examples

### Before

```python
import os, json
def load(dir, cache={}):
    try:
        f = open(os.path.join(dir, "config.json"))
        data = json.load(f)
        cache[dir] = data
        return data
    except:
        return None
```

### After

```python
from dataclasses import dataclass
from pathlib import Path
import json

class ConfigError(Exception):
    """Raised when the configuration file is missing or invalid."""

@dataclass(frozen=True, slots=True)
class Config:
    host: str
    port: int

def load_config(directory: Path) -> Config:
    path = directory / "config.json"
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
        return Config(host=str(raw["host"]), port=int(raw["port"]))
    except FileNotFoundError as err:
        raise ConfigError(f"missing {path}") from err
    except (KeyError, ValueError, TypeError) as err:
        raise ConfigError(f"invalid {path}: {err}") from err
```

### Test

```python
import pytest
from mypkg.config import Config, ConfigError, load_config

@pytest.mark.parametrize("body", ['{}', '{"host": "x", "port": "nope"}', "not json"])
def test_invalid_config_raises(tmp_path, body):
    (tmp_path / "config.json").write_text(body, encoding="utf-8")
    with pytest.raises(ConfigError):
        load_config(tmp_path)

def test_valid_config(tmp_path):
    (tmp_path / "config.json").write_text('{"host": "db", "port": 5432}', encoding="utf-8")
    assert load_config(tmp_path) == Config("db", 5432)
```

### Minimal pyproject.toml

```toml
[project]
name = "mypkg"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = ["httpx>=0.27"]

[dependency-groups]
dev = ["pytest>=8", "ruff>=0.8", "mypy>=1.13"]

[tool.ruff]
target-version = "py312"
[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B", "SIM", "RUF"]

[tool.mypy]
strict = true
```

## Anti-patterns

- ❌ `except: pass` → ✅ catch the specific exception, add context, re-raise or handle meaningfully.
- ❌ `def f(x=[])` → ✅ `def f(x: list[int] | None = None)`.
- ❌ `open(p).read()` without `with` or encoding → ✅ `Path(p).read_text(encoding="utf-8")`.
- ❌ `from module import *` → ✅ explicit imports; define `__all__` in libraries.
- ❌ Dicts with ad-hoc keys passed through ten functions → ✅ a dataclass or TypedDict.
- ❌ `pip install` into the global interpreter → ✅ `uv add` into a project environment with a lockfile.
- ❌ `print` debugging left in library code → ✅ `logging.getLogger(__name__)`.

## Output format

When writing code: give complete runnable modules with imports and type hints, plus the commands to run it and its tests (`uv run …`). When reviewing: group findings as Bugs → Error handling → Typing → Idiom/Style, quote the line, show the fix, and keep style nits short. Mention the minimum Python version a suggestion requires when it is newer than 3.10.

## References

- Python documentation and the relevant PEPs (8, 484, 621, 695)
- uv and Ruff documentation (Astral)
- pytest documentation
- "Fluent Python" by Luciano Ramalho
