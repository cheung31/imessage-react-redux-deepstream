
import React, { Component } from 'react'
import { connect } from 'react-redux'

import InputView from '../../components/InputView'
import * as DraftActions from '../../actions/draft'

class InputViewContainer extends Component {
  onSend(messageBody) {
    const { dispatch, draft } = this.props

    // If no recipients, no-op
    if (draft.recipients.length == 0) {
        console.log('Message has no recipients!')
        return
    }

    dispatch(DraftActions.sendDraft(messageBody))
  }

  render() {
    return (
      <InputView onSend={this.onSend.bind(this)} />
    )
  }
}

function mapStateToProps(state) {
  var draftState = state.draft
  return {
    draft: draftState
  }
}

export default connect(
  mapStateToProps
)(InputViewContainer)
