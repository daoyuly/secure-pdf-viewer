https://chatgpt.com/share/6890e914-6984-8005-aba5-45fa8a5d0d1d
```sh 
# pdf-wasm
cargo install wasm-pack
cargo new --lib pdf-wasm
cd pdf-wasm
# 编译为 WebAssembly 模块
wasm-pack build --target web --release
```