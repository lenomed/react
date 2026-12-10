    import Header from './components/Header';
    import Footer from './components/Footer';  
    
      
      function App(){
          return (
              <>
                  <Header />
                  <main>
                    <section className="hero">
                      <h1>Welcome</h1>
                      <p>Train at your own pace with friendly coaches.</p>
                      <button>Book A Free Session</button>
                    </section>
                    <p>small group classes for every level.</p>
                  </main>
                  <Footer />
              </> 
          )
        }

        export default App;