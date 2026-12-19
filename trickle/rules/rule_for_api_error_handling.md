When calling Trickle Database APIs (like trickleListObjects or trickleCreateObject):
- Always use a `try-catch` block AND consider adding a `.catch()` on the promise for network-level failures like "Failed to fetch".
- Implement a simple retry mechanism (e.g., one retry after 1 second) for transient network issues.
- Ensure that the application UI does not crash if a fetch fails; provide a visual fallback state (error message or empty state).
- Log the specific error to the console for debugging while showing a user-friendly message.