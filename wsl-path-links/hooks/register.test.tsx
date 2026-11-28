import { expect, test } from 'claude-code/testing'

import { isImage, windowsPath } from './register'

const O = { distro: 'Ubuntu', home: '/home/me' }

test('image files are told apart by extension', async () => {
  for (const p of ['/tmp/a.png', '/tmp/b.JPG', '/tmp/c.jpeg', '/tmp/d.webp', '/tmp/e.svg', '/tmp/f.tif']) {
    expect(isImage(p)).toBe(true)
  }
  for (const p of ['/tmp/a.ts', '/tmp/png', '/tmp/a.png.txt', '/tmp/dir/']) {
    expect(isImage(p)).toBe(false)
  }
})

test('a WSL path becomes the UNC path Windows opens', async () => {
  expect(windowsPath('/home/me/shot.png', O)).toBe('\\\\wsl.localhost\\Ubuntu\\home\\me\\shot.png')
})
