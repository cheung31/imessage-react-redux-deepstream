
import React, { Component } from 'react'
import style from './style.css'

class InputView extends Component {
  onKeyPress(e) {
    if (e.which != 13 || e.shiftKey) {
      return
    }
    e.preventDefault()
    const { onSend } = this.props

    var messageBody = this.textarea.value
    if (messageBody) {
        onSend(messageBody)
        this.textarea.value = ''
    }
  }

  onSendClick(e) {
    e.preventDefault()
    const { onSend } = this.props

    var messageBody = this.textarea.value
    if (messageBody) {
        onSend(messageBody)
        this.textarea.value = ''
    }
  }

  render() {
    return (
      <div className={style.inputView}>
        <textarea ref={(c) => this.textarea = c} placeholder="Enter a message..." rows="1" onKeyPress={this.onKeyPress.bind(this)} ></textarea>
        <a href="#" className={style.button} onClick={this.onSendClick.bind(this)}>Send</a>
      </div>
    )
  }
}

export default InputView
