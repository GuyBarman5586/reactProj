




import React from 'react';

const App = () => {
  return (
    <div className="App">
      <header>
        <h1>Welcome to My React App</h1>
      </header>
      <main>

        <>
            <Product name="Sample Product1" price={29.99} availability={true}/>
            <Product name="Sample Product2" price={39.99} availability={true}/>
            <Product name="Sample Product3" price={49.99} availability={true}/>
            <Product name="Sample Product4" price={59.99} availability={true}/>
        </>
        <p>This is a basic React component.</p>
      </main>
    </div>
  );
}

export default App;
