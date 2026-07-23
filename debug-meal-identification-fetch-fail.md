# Debug: Meal Identification Failed to Fetch

**Status:** [OPEN]
**Session ID:** meal-identification-fetch-fail

## Symptom
- 在饮食记录页面上传图片后，显示「识别失败：Failed to fetch」
- 期望：AI 成功识别餐食并返回营养数据

## Hypotheses
1. Backend proxy server (`server.js`) is not running on port 3001
2. Frontend `API_BASE_URL` is misconfigured
3. Qiniu API key/model is invalid or exhausted
4. Base64 image payload is too large and times out
5. CORS/proxy configuration blocks the browser request

## Evidence Log

