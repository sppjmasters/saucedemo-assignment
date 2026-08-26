import {Page, Locator} from 'playwright';

export class RahulShettylogin{
name:Locator;
email:Locator;
password:Locator;
submitbutton:Locator;
checkbox:Locator;
gender:Locator;
popupbutton:Locator;

constructor(page:Page){
    this.name=page.locator('input[name="name"]').first();
    this.email=page.locator('input[name="email"]');
    this.password=page.locator('#exampleInputPassword1');
    this.submitbutton=page.locator('input[value="Submit"]');
    this.checkbox=page.getByLabel('Check me out if you Love IceCreams!');
    this.gender = page.locator('#exampleFormControlSelect1');
    this.popupbutton= page.locator('#alert');
}

async fillnamepasswordemail(name:string,email:string,password:string):Promise<void>{
    await this.name.fill(name);
    await this.email.fill(email);
    await this.password.fill(password);
}

async clickcheckbox():Promise<void>{
    await this.checkbox.check();}

 async selectgender():Promise<string>{
    
    await this.gender.selectOption('Female');
    await console.log(await this.gender.inputValue());
    return await this.gender.inputValue();
}   

async clickpopupbutton():Promise<void>{
    await this.popupbutton.click();
}



}


