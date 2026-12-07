const app = {
  name: "my-app",
  scripts: {
    dev: "vite",
  },
  dependencies: {
    express: "^4.18.2",
    react: "^18.2.0",
  },
};

console.log(Object.keys(app.dependencies).length);
console.log(`npm run dev executes: ${app.scripts.dev}`);