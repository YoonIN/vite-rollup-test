
// Vite import.meta.glob 패턴 - 동적 import (eager: false)
const moduleLoaders = import.meta.glob('./*.tsx');

export { moduleLoaders };