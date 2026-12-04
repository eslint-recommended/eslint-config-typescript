'use strict'

// Try ESLint on this file

/**
 * @param username - user name
 */
const sayHello = (username: string): void => {
  console.log(`Hello, ${username}`)
}

const myName = 'Alice'
sayHello(myName)
