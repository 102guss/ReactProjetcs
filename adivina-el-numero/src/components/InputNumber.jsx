function InputNumber({ value, onChange, onSubmit, disabled }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSubmit()
    }
  }

  return (
    <div style={{ margin: '20px 0' }}>
      <input
        type="number"
        min="1"
        max="100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={disabled}
        placeholder="Ingresa un número"
        style={{ padding: '10px', fontSize: '16px', marginRight: '10px' }}
      />
      <button 
        onClick={onSubmit} 
        disabled={disabled || !value}
        style={{ padding: '10px 20px', fontSize: '16px' }}
      >
        Adivinar
      </button>
    </div>
  )
}

export default InputNumber