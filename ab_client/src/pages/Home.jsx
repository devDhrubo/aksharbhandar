const Home = () => {
  return (
    <div className="container text-center mx-auto mt-52">
      <h2 className="text-4xl font-bold text-orange-500">Welcome Back!</h2>
      <div>
        <h2>Enter Your Details to Login</h2>
        <div className="flex flex-col items-center mt-4 gap-5">
          <input type="text" placeholder="username" className="input" />
          <input type="password" placeholder="password" className="input" />
          <button className="btn bg-orange-500 text-white">Login</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
