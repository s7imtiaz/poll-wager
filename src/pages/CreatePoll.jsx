import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { MOCK_USER } from '../utils/mockData';
import '../styles/create-poll.css';

const CreatePoll = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState([
    { text: '', odds: 2.0 },
    { text: '', odds: 2.0 }
  ]);
  const [duration, setDuration] = useState('24h');

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index].text = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 4) {
      setOptions([...options, { text: '', odds: 2.0 }]);
    }
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to backend
    // For now, we'll just log it and redirect
    console.log({
      question,
      options,
      duration,
      creator: MOCK_USER
    });
    
    // Simulate delay
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <div className="create-poll-page">
      <h1>Create New Wager</h1>
      
      <form onSubmit={handleSubmit} className="create-poll-form">
        <div className="form-group">
          <label>Question</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What will happen?"
            required
            className="main-input"
          />
        </div>

        <div className="form-group">
          <label>Options</label>
          <div className="options-list">
            {options.map((option, index) => (
              <div key={index} className="option-input-row">
                <input
                  type="text"
                  value={option.text}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  required
                />
                {options.length > 2 && (
                  <button 
                    type="button" 
                    onClick={() => removeOption(index)}
                    className="remove-option-btn"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          {options.length < 4 && (
            <button type="button" onClick={addOption} className="add-option-btn">
              <Plus size={18} />
              Add Option
            </button>
          )}
        </div>

        <div className="form-group">
          <label>Duration</label>
          <select 
            value={duration} 
            onChange={(e) => setDuration(e.target.value)}
            className="duration-select"
          >
            <option value="1h">1 Hour</option>
            <option value="24h">24 Hours</option>
            <option value="3d">3 Days</option>
            <option value="1w">1 Week</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            Create Poll
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePoll;
