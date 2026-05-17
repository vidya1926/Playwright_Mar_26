abstract class WrapperClass{

    //implemented -->method with logic
    typeandEnter(){
        console.log("Fill the data and do enter")
    }

    //unimplemented method -method without logic
    abstract typeAndTab():void

}

class BaseClass extends WrapperClass{
    typeAndTab(){      }
    hoverandClick(){
        console.log("mouse hover and click")
    }
}

const obj=new BaseClass()
obj.typeandEnter()
obj.typeAndTab()
obj.hoverandClick()

interface PageActions{
    //unimplemented method
    /**
     * open() -->supports to open a page
     * expection -->page is not found
     * mehtod dont return anything
     */
    open():void
    close():void
    verifyTitle():void
}
//interface allows to acheive multiple inheritance

interface BrowserActions{

     handlingWindow():void
}
class LoginPage extends WrapperClass implements PageActions,BrowserActions{

   open(){// add loggic if required  
     }
    close(){

    }
    verifyTitle(){

    }

    typeAndTab(){

    }
    handlingWindow(){

    }
}

const abstr=new LoginPage()


