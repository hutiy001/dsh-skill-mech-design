# 缺陷登记
字段：ID、标题、类别、严重度、首次发现版本、状态、结构定位、失效后果、根因、整改、责任人、验证方法、判据、Evidence ID及复发记录。
严重度CRITICAL/HIGH/MEDIUM/LOW。CRITICAL/HIGH为发布阻断；风险接受须有责任人、依据和期限，不得接受违法或不可接受安全风险。
状态OPEN→FIXED→VERIFIED；验证失败REOPENED。只有独立验证证据满足判据才能VERIFIED。稳定ID跨版本追踪；同一缺陷连续两轮开放触发停止。
