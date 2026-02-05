////span[text()='Missing Attendance']/a[@role='button']
import { Page, expect } from "@playwright/test";
import {DataTable} from "@cucumber/cucumber";
import {loadFixture} from "../utils/dataLoader";
import {isValidWeekdayAndNotFuture, isNotFuture} from "../utils/utilities"

export class AttendancePage {
    constructor(private page: Page) {
    }

    private missingAttendance = () => this.page.locator('iframe[name*="tool_content_"]').contentFrame().getByRole('button', { name: 'Alerts' }).nth(1);
    private firstMissingAttendance = () => this.page.locator('iframe[name*="tool_content_"]').contentFrame().locator('//div[@role="dialog"]//td/button[@data-cid="Link"]').nth(0)
    private frame = () => this.page.frameLocator('iframe[name*="tool_content_"]');
    async clickMissingAttendanceBtn() {
        await this.missingAttendance().click();
    }
    async clickFirstMissingAttendance() {
        await this.firstMissingAttendance().click();
    }
    async checkInputValue(courseName: string, value: string){
        const frame = this.frame();
        await frame.locator("tbody tr").first().waitFor({ state: "visible", timeout: 20000 });
        const row = frame.locator("tbody tr").filter({ hasText: courseName }).first();
        await expect(row).toBeVisible({ timeout: 20000 }); // better than toHaveCount(1) if duplicates exist
        const input = row.locator("td").nth(2).locator("input");
        await input.waitFor({ state: "visible", timeout: 20000 })
        let inputValue = await input.inputValue()
        let modifiedValue = inputValue.trim() == "1 hrs 0 min" ? "60" : inputValue.replace("min","").trim()
        console.log("After filling courseName: ", courseName, " inputValue: ", inputValue, " Value:", value);
        return modifiedValue == value;
    }

    async enterValueForCourse(courseName: string, value: string) {
        console.log("courseName: ", courseName)
        if (!courseName) throw new Error("courseName is empty/undefined");

        const frame = this.frame();

        await frame.locator("tbody tr").first().waitFor({ state: "visible", timeout: 20000 });
        const row = frame.locator("tbody tr").filter({ hasText: courseName }).first();
        await expect(row).toBeVisible({ timeout: 20000 }); // better than toHaveCount(1) if duplicates exist
        const input = row.locator("td").nth(2).locator("input");
        await input.waitFor({ state: "visible", timeout: 20000 });
        if(value == "60")
            await input.click();
        else {
            await input.click();
            await input.fill(value);
        }
        let rowName = await  row.locator("td").nth(0).innerText();
        const valuefilled = await input.inputValue();
        console.log("rowName=> :", rowName, "valuefilled =>", valuefilled);

    }
    async enterValuesToFixedClasses(table: DataTable) {
        const rows = table.hashes();
        // [
        //   { Course Name: 'Art 4 E1 VA - Banks', Hours: '120' },
        //   { Course Name: 'Health 4 ED VA - Osborne', Hours: '95' }
        // ]

        for (const row of rows) {
            await this.enterValueForCourse(
                row["CourseName"],
                row["Duration"]
            );
        }
        await this.page.waitForTimeout(10000)
    }

    async enterValuesToAlternatingClasses(table: DataTable){
        const rows = table.hashes();
       ////span[@data-cid="Position Popover"]//span[@direction="row"]/span
        const frame = this.frame();
        let text= await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
        const date = new Date(text);
        const day = date.getDate();
        console.log(text)
        for (const row of rows) {
          let day = date.getDate() % 2 === 0? "Even" : "Odd"
           if(row["Date"] == day) {
               await this.enterValueForCourse(
                   row["CourseName"],
                   row["Duration"],
               );
           }
        }
        await this.page.waitForTimeout(10000)
    }
   async saveAttendance() {
        const frame = this.frame();
        const saveBtn =  frame.getByRole('button', { name: 'Save' });
        await saveBtn.click();
       await expect(saveBtn).toBeDisabled({ timeout: 10000 });
   }
   async controlAllEntries(fileName:string){
       const data = loadFixture<{ courses: { CourseName: string; Duration: number; Date: string }[] }>(fileName);
       const frame = this.frame()
       let text= await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
       const date = new Date(text);
       const day = date.getDate();
       const dayType = day % 2 === 0 ? "Even" : "Odd";
       for (const c of data.courses) {
           console.log("c.Date => ", c.Date, "dayType: ", dayType)
           if(c.Date == "All" || c.Date == dayType) {
               let check = await this.checkInputValue(c.CourseName, c.Duration.toString());
               expect(check).toBeTruthy()
           }
       }
       let dailyTotal = await frame.locator('//td[contains(.,"Daily Total")]').innerText()
       console.log("here dailyTotal: => ", dailyTotal)
       expect(dailyTotal).toContain("6 hrs 0 min")
   }
   async enterAttendanceFromJsonFile(fileName: string){
       const data = loadFixture<{ courses: { CourseName: string; Duration: number; Date: string }[] }>(fileName);
       const frame = this.frame();
       let text= await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
       const date = new Date(text);
       const day = date.getDate();
       const dayType = day % 2 === 0 ? "Even" : "Odd";
       for (const c of data.courses) {
           console.log("c.Date => " , c.Date, "dayType: ", dayType )
           if(c.Date == "All" || c.Date == dayType) {
               await this.enterValueForCourse(c.CourseName, String(c.Duration));
           }
       }
   }
   async movetoNextDay(){
        const frame = this.frame();
        const moveToNextDayBtn =  frame.locator('//button[@data-cid="BaseButton IconButton"]').last();
        await moveToNextDayBtn.click();
        await this.page.waitForTimeout(3000)
   }


   async fillAllMissingAttendance(fileName: string, number: number){

       await this.clickMissingAttendanceBtn();
       await this.clickFirstMissingAttendance();
       const frame = this.frame();
       let saveBtn =  frame.getByRole('button', { name: 'Save' });
       let text = await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
       let dailyTotal = await frame.locator('//td[contains(.,"Daily Total")]').innerText()
     //  const date = new Date(text);
       let it =0
       console.log(dailyTotal);
       console.log("Date===>", text);
       console.log("isValidWeekdayAndNotFuture:==>" , isValidWeekdayAndNotFuture(text) , " await saveBtn.isEnabled() => ", await saveBtn.isEnabled() )
       for(let i=0; i< number; i++) {
           console.log("Date===>", text);
           const frame = this.frame();
           dailyTotal = await frame.locator('//td[contains(.,"Daily Total")]').innerText()
           if(isValidWeekdayAndNotFuture(text) && !dailyTotal.includes("6 hrs 0 min")) {
               await this.enterAttendanceFromJsonFile(fileName);
               await this.controlAllEntries(fileName)
               await this.saveAttendance()
           }
           await this.movetoNextDay()
           text = await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
           console.log("Final ==> Date ==> ", text, " daily total => : ", dailyTotal);

       }
       await this.page.waitForTimeout(5000)


   }
    async clickOnTheDate(){
        const frame = this.frame();
        await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().click()
    };

    async gotoDate(dateText:string){
        const frame = this.frame();
        await frame.getByRole('button', { name: 'Previous month' }).click()
        const date = new Date(dateText);
        const monthName = date.toLocaleString('en-US', { month: 'long' })
        let month = await frame.locator('//span[@data-cid="Calendar"]//button[contains(@class,"--inlineBlock-baseButton")]/parent::div/span').innerText()
        expect(month).toContain(monthName)
        const day = date.getDate()
        const year = date.getFullYear();
        let mDate = day+" " + monthName + " " + year;
        await frame.getByRole('button', { name: mDate, exact: true }).click();
        console.log(mDate);
        await this.page.waitForTimeout(3000)
    }
    async findAllAbsentDurations(duration:string){
        const frame = this.frame();
        let text = await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
        let it =0
        while(isNotFuture(text) && it < 10) {
            let dailyTotal = await frame.locator('//td[contains(.,"Daily Total")]').innerText()
            if (!dailyTotal.includes("6 hrs 0 min") && isValidWeekdayAndNotFuture(text)) {
                console.log("Date===>", text, " daily total => ", dailyTotal);
            }
            await this.movetoNextDay()
            text = await frame.locator('//span[@data-cid="Position Popover"]//span[@direction="row"]/span').first().innerText()
            it++
        }
    }

}
