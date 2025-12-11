# Todo Tree Configuration Guide

## Installation

1. Install the [Todo Tree](https://marketplace.visualstudio.com/items?itemName=Gruntfuggly.todo-tree) extension in VS Code.

## Configuration

To configure Todo Tree, add the following settings to your `settings.json`:

```jsonc
{
	"todo-tree.regex.regex": "(//|#|<!--|;|/\\*|^|^\\s*(-|\\d+.))\\s*($TAGS).*(\\n\\s*//\\s{2,}.*)*",
	"todo-tree.general.statusBar": "total",
	"todo-tree.general.showIconsInsteadOfTagsInStatusBar": true,
	"todo-tree.filtering.excludeGlobs": [
		"**/node_modules/**",
		"**/dist/**",
		"**/build/**",
		"**/.git/**",
	],
}
```

## Available Tags

You can use the following tags to organize your tasks:

### Task Management

- `TODO`: General tasks to be completed.
- `[ ]`: Unchecked task item.
- `[x]`: Completed task item.
- `INCOMPLETE`: Partially completed features.
- `RECHECK`: Items needing verification.

### Development

- `BUG`: Known issues that need fixing.
- `FIXME`: Code that needs improvement.
- `SECURITY`: Security-related concerns.
- `HACK`: Temporary solutions.
- `DEBUG`: Debugging notes.
- `PERF`: Performance improvements.
- `TEST`: Testing-related tasks.
- `API`: API-related tasks.
- `DEPRECATED`: Outdated code.

### Documentation

- `DOCS`: Documentation tasks.
- `NOTE`: Important information.
- `USEFUL`: Helpful tips or code snippets.
- `COMMENT`: Detailed explanations.
- `LEARN`: Learning resources or topics.
- `SEE NOTES`: References to external docs.

### Review & Planning

- `REVIEW`: Code needing review.
- `IDEAS`: Future improvements.
- `POST`: Post-deployment tasks.

## Usage Examples

Here are some examples of how to use these tags in different languages:

### JavaScript

```javascript
// TODO: Implement user authentication
// BUG: Fix memory leak in WebSocket
// SECURITY: Add input validation
```

### Python

```python
# TODO: Add type hints
# PERF: Optimize database query
# TEST: Add unit tests
```

### HTML

```html
<!-- TODO: Add aria labels -->
<!-- FIXME: Fix mobile layout -->
```

## Excluded Paths

The following paths are excluded by default:

- `node_modules/`
- `dist/`
- `build/`
- `.git/`

These paths will not be displayed in the Todo Tree, helping you focus on the relevant code files.
