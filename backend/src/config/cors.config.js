export class CorsConfig {
  static getAllowedOrigins() {
    const raw = process.env.CORS_ORIGIN || '';
    const list = raw
      .split(',')
      .map((item) => item.trim().replace(/\/+$/, ''))
      .filter(Boolean);

    if (list.length === 0) return '*';
    return list;
  }
}
