import Cookies from "universal-cookie";
import type { CookieSetOptions } from "universal-cookie";

const cookies = new Cookies();

class CookiesServices {
  get<T = unknown>(name: string): T | undefined {
    return cookies.get(name);
  }
  set<T>(
    name: string,
    value: T,
    options: CookieSetOptions = { path: "/" }
  ): void {
    cookies.set(name, value, options);
  }

  remove(name: string, options: CookieSetOptions = { path: "/" }): void {
    cookies.remove(name, options);
  }
}

export default new CookiesServices();
