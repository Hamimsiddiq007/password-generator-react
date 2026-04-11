import React, { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {

  const [length, setLength] = useState(8)
  const [numAllow, setNumAllow] = useState(false)
  const [charAllow, setCharAllow] = useState(false)
  const [password, setPassword] = useState('')

  const passwordRef = useRef(null)

  const copyPassword = useCallback(() => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 100)
  }, [password])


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

  useEffect(() => {
    generatePassword()
  }, [length, numAllow, charAllow, generatePassword])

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
          ref={passwordRef}
          />
          <button onClick={copyPassword} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input 
            type="range" 
            min={6}
            max={50}
            value={length}
            className='cursor-pointer'
            onChange={(e) => setLength(Number(e.target.value))}
            />
            <label className='text-orange-500 font-bold'>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox"
            defaultChecked={numAllow}
            id="numbers"
            onChange={(e) => setNumAllow(e.target.checked)}
            />
            <label htmlFor="numbers" className='text-orange-500 font-bold'>Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox"
            defaultChecked={charAllow}
            id="characters"
            onChange={() => setCharAllow((prev) => !prev)}
            />
            <label htmlFor="characters" className='text-orange-500 font-bold'>Characters</label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
