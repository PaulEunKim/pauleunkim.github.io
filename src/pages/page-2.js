import React from 'react'
import Container from '../components/container.js'
// import styles from './index.module.scss'
import Link from 'gatsby-link'

import {MDCTextField} from '@material/textfield';

const textField = new MDCTextField(document.querySelector('.mdc-text-field'));

const SecondPage = () => (
    <div className="mdc-text-field">
      <input type="text" id="my-text-field" className="mdc-text-field__input"/>
        <label className="mdc-floating-label" htmlFor="my-text-field">Hint text</label>
        <div className="mdc-line-ripple">Hello</div>
    </div>
)

export default SecondPage
