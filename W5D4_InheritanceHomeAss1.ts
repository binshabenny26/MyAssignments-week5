class Browser{

    browserName:String
    browserVersion:String

    constructor(browserName1:String,browserVersion1:String){

        this.browserName = browserName1
        this.browserVersion = browserVersion1
    }

    openURL(){
       
     console.log("Open Browser");

    }

    closeBrowser(){

    console.log("Close Browser");
    
    }
    navigateBack(){

        console.log("Navigate Back");
    }

}

class Chrome extends Browser{

   openIncognito(){

    console.log("Open Incognito");
    }

    clearCache(){

        console.log("Clear Cache");
    }
}

class edge extends Browser{

    takeSnap(){
        console.log("Take Snap");
    }

    clearCookies(){
        console.log("Clear Cookies");
    }

    
}
class Safari extends Browser{

    readerMode(){
        console.log("Reader Mode");
    }

    fullScreenMode(){
        console.log("Full Screen Mode");
    }

   
}

const obj = new Chrome("Chrome","v114")
obj.openURL()
obj.closeBrowser()
obj.navigateBack()
obj.openIncognito()
obj.clearCache()
const obj1 = new edge("Edge","v114")
obj1.openURL()
obj1.closeBrowser()
obj1.navigateBack()
obj1.takeSnap()
obj1.clearCookies()
const obj2 = new Safari("Safari","v114")
obj2.openURL()
obj2.closeBrowser()
obj2.navigateBack()
obj2.readerMode()
obj2.fullScreenMode()