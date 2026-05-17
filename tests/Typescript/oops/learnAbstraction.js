"use strict";
class WrapperClass {
    //implemented -->method with logic
    typeandEnter() {
        console.log("Fill the data and do enter");
    }
}
class BaseClass extends WrapperClass {
    typeAndTab() { }
    hoverandClick() {
        console.log("mouse hover and click");
    }
}
const obj = new BaseClass();
obj.typeandEnter();
obj.typeAndTab();
obj.hoverandClick();
class LoginPage extends WrapperClass {
    open() {
    }
    close() {
    }
    verifyTitle() {
    }
    typeAndTab() {
    }
    handlingWindow() {
    }
}
const abstr = new LoginPage();
