function Message({ message, isWon }) {
  const messageStyle = {
    fontSize: '18px',
    margin: '20px 0',
    padding: '10px',
    borderRadius: '5px',
    backgroundColor: isWon ? '#d4edda' : '#d3d4d1',
    color: isWon ? '#155724' : '#495057',
    border: isWon ? '1px solid #c3e6cb' : '1px solid #dee2e6'
  }

  return (
    <div style={messageStyle}>
      {message}
    </div>
  )
}

export default Message