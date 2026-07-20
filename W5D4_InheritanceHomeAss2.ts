class TestData{

    enterCredentials(){

        console.log("Entering credentials");
    }
    navigateToHomePage(){

        console.log("Navigating to Home Page");
    }

}

class LoginTestData extends TestData{

    enterUsername(){
        console.log("Entering Username");
    }
    enterPassword(){
        console.log("Entering Password");
    }

}
const obj3 = new TestData()
obj3.enterCredentials()
obj3.navigateToHomePage()
const obj4 = new LoginTestData()
obj4.enterCredentials()
obj4.navigateToHomePage()
obj4.enterUsername()
obj4.enterPassword()