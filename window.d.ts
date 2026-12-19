export {};

declare global {
  interface Window {
    __tradeWingsToastTimer?: ReturnType<typeof setTimeout>;
  }
}
