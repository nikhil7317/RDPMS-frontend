import React, { createContext, useContext, useState } from 'react';

// Create Context
const TabContext = createContext();

// Custom Hook to use the Tab Context
export const useTabContext = () => {
  return useContext(TabContext);
};

// TabProvider component to provide global state to the app
export const TabProvider = ({ children, sections }) => {
  const [tabValue, setTabValue] = useState(0); // Default value is 0
  const [selectedSection, setSelectedSection] = useState(sections[0] || ""); // Default to the first section

  // Update the selected section based on the tabValue
  const handleTabChange = (newTabValue) => {
    setTabValue(newTabValue);
    setSelectedSection(sections[newTabValue]); // Update selected section
  };

  return (
    <TabContext.Provider value={{ tabValue, selectedSection, sections, handleTabChange }}>
      {children}
    </TabContext.Provider>
  );
};
