// next.config.d.ts
declare module 'next' {
  interface NextConfig {
    skipTrailingSlashRedirect?: boolean
  }
}

declare module '@next/bundle-analyzer' {
  function withBundleAnalyzer(config: any): any
  export default withBundleAnalyzer
}