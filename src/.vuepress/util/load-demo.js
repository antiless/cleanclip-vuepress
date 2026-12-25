// 演示的脚本每种语言一份，用到才装，只装一次
import version from './demo-version'

const done = {}
export const asset = name => `/demo/${name}?v=${version}`
export function load (name, pick) {
  return done[name] || (done[name] = new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = asset(name)
    s.onload = () => resolve(pick())
    s.onerror = () => { delete done[name]; reject(new Error(name)) }
    document.head.appendChild(s)
  }))
}
