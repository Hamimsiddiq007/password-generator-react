import React, { useCallback, useState } from 'react'

const App = () => {

  const [length, setLength] = useState(8)
  const [numAllow, setNumAllow] = useState(false)
  const [charAllow, setCharAllow] = useState(false)
  const [password, setPassword] = useState('')

  const generatePassword = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if(numAllow) str += '0123456789'
    if(charAllow) str += '!@#$%^&*()_+'

    for(let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, numAllow, charAllow, setPassword])

  return (
    <div>
      <div className="w-full max-w-md mx-auto text-center shadow-md rounded-lg px-6 py-4 mt-8 text-gray-500 bg-gray-600">
        <h1 className='text-center text-3xl text-white mb-2'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input type="text"
          value={password}
          className='w-full outline-none bg-amber-50 px-3 py-1'
          placeholder='Password'
          readOnly
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
      </div>
    </div>
  )
}

export default App
