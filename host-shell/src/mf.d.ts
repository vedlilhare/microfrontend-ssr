declare module "*.cjs" {
  export function render(
    url: string,
    res: import("express").Response
  ): Promise<void>;
}