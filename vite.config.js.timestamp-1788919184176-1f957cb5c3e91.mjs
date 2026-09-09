// vite.config.js
import react from "file:///D:/Medical-Front/node_modules/@vitejs/plugin-react-swc/index.mjs";
import path from "path";
import { defineConfig } from "file:///D:/Medical-Front/node_modules/vite/dist/node/index.js";
var __vite_injected_original_dirname = "D:\\Medical-Front";
var vite_config_default = defineConfig({
  plugins: [
    react()
    // checker({ ... }),
  ],
  resolve: {
    alias: {
      // This is cleaner and more compatible
      "src": path.resolve(__vite_injected_original_dirname, "src"),
      // Optional: also add '@' alias
      "@": path.resolve(__vite_injected_original_dirname, "src")
    }
  },
  server: {
    port: 3001,
    host: "localhost",
    open: true
    // Enable HTTPS for Facebook SDK (required for FB.login)
    // Vite will automatically generate self-signed certificates
    // https: true,
  },
  preview: {
    port: 3030,
    // ALL ACCESS FOR ALL HOSTS
    allowedHosts: ["*"]
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxNZWRpY2FsLUZyb250XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxNZWRpY2FsLUZyb250XFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9NZWRpY2FsLUZyb250L3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0LXN3Yyc7XHJcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcbiAgcGx1Z2luczogW1xyXG4gICAgcmVhY3QoKSxcclxuICAgIC8vIGNoZWNrZXIoeyAuLi4gfSksXHJcbiAgXSxcclxuICByZXNvbHZlOiB7XHJcbiAgICBhbGlhczoge1xyXG4gICAgICAvLyBUaGlzIGlzIGNsZWFuZXIgYW5kIG1vcmUgY29tcGF0aWJsZVxyXG4gICAgICAnc3JjJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJ3NyYycpLFxyXG4gICAgICAvLyBPcHRpb25hbDogYWxzbyBhZGQgJ0AnIGFsaWFzXHJcbiAgICAgICdAJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJ3NyYycpLFxyXG4gICAgfSxcclxuICB9LFxyXG4gIHNlcnZlcjoge1xyXG4gICAgcG9ydDogMzAwMSxcclxuICAgIGhvc3Q6ICdsb2NhbGhvc3QnLFxyXG4gICAgb3BlbjogdHJ1ZSxcclxuICAgIC8vIEVuYWJsZSBIVFRQUyBmb3IgRmFjZWJvb2sgU0RLIChyZXF1aXJlZCBmb3IgRkIubG9naW4pXHJcbiAgICAvLyBWaXRlIHdpbGwgYXV0b21hdGljYWxseSBnZW5lcmF0ZSBzZWxmLXNpZ25lZCBjZXJ0aWZpY2F0ZXNcclxuICAgIC8vIGh0dHBzOiB0cnVlLFxyXG4gIH0sXHJcbiAgcHJldmlldzoge1xyXG4gICAgcG9ydDogMzAzMCxcclxuICAgIC8vIEFMTCBBQ0NFU1MgRk9SIEFMTCBIT1NUU1xyXG4gICAgYWxsb3dlZEhvc3RzOiBbJyonXVxyXG4gIH0sXHJcbn0pOyJdLAogICJtYXBwaW5ncyI6ICI7QUFBc08sT0FBTyxXQUFXO0FBQ3hQLE9BQU8sVUFBVTtBQUNqQixTQUFTLG9CQUFvQjtBQUY3QixJQUFNLG1DQUFtQztBQU16QyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTO0FBQUEsSUFDUCxNQUFNO0FBQUE7QUFBQSxFQUVSO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxPQUFPO0FBQUE7QUFBQSxNQUVMLE9BQU8sS0FBSyxRQUFRLGtDQUFXLEtBQUs7QUFBQTtBQUFBLE1BRXBDLEtBQUssS0FBSyxRQUFRLGtDQUFXLEtBQUs7QUFBQSxJQUNwQztBQUFBLEVBQ0Y7QUFBQSxFQUNBLFFBQVE7QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUlSO0FBQUEsRUFDQSxTQUFTO0FBQUEsSUFDUCxNQUFNO0FBQUE7QUFBQSxJQUVOLGNBQWMsQ0FBQyxHQUFHO0FBQUEsRUFDcEI7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
