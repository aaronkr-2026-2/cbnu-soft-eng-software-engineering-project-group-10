# ADR 0002 — REST writes and server-sent events

**Accepted.** Conversation participants need timely updates and reliable recovery after a disconnect. Persist messages through authenticated HTTP requests with a client message identifier. Use a server-sent event to prompt a history refresh. The database remains authoritative after reconnects.

WebSockets would support bidirectional live signals such as typing indicators but add connection management. The chosen approach consumes an HTTP connection per active stream and needs a shared notification mechanism if deployed across multiple processes.
