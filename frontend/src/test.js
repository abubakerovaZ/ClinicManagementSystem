const AppRouter = () => {
    const [responseData, setResponseData] = useState(null);

    return (
        <div>
            <Routes>
                <Route path="/" element={
                    <>
                        <Header />
                        <Main />
                        <CalculatorForm />
                        <About />
                        <Contact />
                        <Footer />
                    </>
                } />
                <Route path="/secret/login" element={<Login />} />
                <Route path="/secret/register" element={<Register />} />
                <Route element={<PrivateRoutes  />}>
                    <Route element={<AdminPanel/>} path="/secret/admin">
                        <Route path="calculator" element={<Calculator setResponseData={setResponseData}/>} />
                        <Route path="calculation" element={<DataTable responseData={responseData} />} />
                        <Route path="request" element={<Request />} />
                        {/*<Route path="request/page=:page" element={<Request />} />*/}
                        <Route path="request/details/:id" element={<Details />} />
                        <Route path="report" element={<Report />} />
                    </Route>
                </Route>
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
};

export default AppRouter;
