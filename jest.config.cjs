module.exports={
 testEnvironment:"jsdom",
 roots:["<rootDir>/src"],
 setupFilesAfterEnv:["@testing-library/jest-dom","<rootDir>/scripts/jest-setup.cjs"],
 transform:{"^.+\\.[jt]sx?$":["@swc/jest",{jsc:{transform:{react:{runtime:"automatic"}}}}]},
 transformIgnorePatterns:["node_modules/(?!vinext/)"],
 moduleNameMapper:{"^@/(.*)$":"<rootDir>/src/$1","^next/(.*)$":"<rootDir>/node_modules/vinext/dist/shims/$1.js","\\.css$":"<rootDir>/scripts/style.cjs"}
}
