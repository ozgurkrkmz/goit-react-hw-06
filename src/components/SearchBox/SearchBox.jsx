import React from 'react';
import styles from './SearchBox.module.css';

const SearchBox = ({ filteredName, setFilteredName }) => {
  const handleChange = (e) => {
    setFilteredName(e.target.value);
  };

  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="🔍 Ara..."
        value={filteredName}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBox;