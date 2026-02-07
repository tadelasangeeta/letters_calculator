// Write your code here.
import './index.css'
import {Component} from 'react'

class LettersCalculator extends Component {
  state = {noLetters: 0}

  handleCount = e => {
    if (e.target.value === '') {
      this.setState({noLetters: 0})
    } else {
      this.setState(prevState => {
        return {noLetters: prevState.noLetters + 1}
      })
    }
  }

  render() {
    const {noLetters} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <div className="card">
            <h1 className="heading">Calculate the Letters you enter</h1>
            <label htmlFor="letterCount" className="para">
              Enter the phrase
            </label>
            <input
              id="letterCount"
              placeholder="Enter the phrase"
              type="text"
              onChange={this.handleCount}
              className="input"
            />
            <p className="count-para">No.of letters: {noLetters}</p>
          </div>
          <div className="image-card">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
              alt="letters calculator"
            />
          </div>
        </div>
      </div>
    )
  }
}

export default LettersCalculator