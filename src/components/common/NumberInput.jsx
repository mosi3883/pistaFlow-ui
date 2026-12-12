import { useState } from 'react';

function NumberInput(props) {
  const { defaultValue: val, ...others } = props;
  console.log(val, others);
  const [amount, setAmount] = useState(val);
  function formatNumber(value) {
    if (!value) return '';
    return new Intl.NumberFormat('en-US').format(value);
  }
  function handleChange(e) {
    const value = e.target.value.replace(/,/g, '');
    if (!/^\d*$/.test(value)) return;
    setAmount(value);
  }
  return <input type='text' value={formatNumber(amount)} onChange={handleChange} {...others} />;
}

export default NumberInput;
