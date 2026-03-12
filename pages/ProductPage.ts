import{test,expect, Locator, Page} from "@playwright/test"
import { playwrightGenerics } from "../utils/playwrightGenerics"

class ProductPage extends playwrightGenerics
{ 
    readonly createPdtButton:Locator
    readonly productID:Locator
    readonly productName:Locator
    readonly productDesc:Locator
    readonly productPrice:Locator
    readonly colorDropdown:Locator
    readonly activeCheckbox:Locator
    readonly saveBtn:Locator
    readonly cancelBtn:Locator

    constructor(page:Page)
    {
        super();
        this.createPdtButton = page.getByRole("button",{name:"+ Create Product"})
        this.productID = page.getByPlaceholder("Product ID")
        this.productName = page.getByPlaceholder("Product Name")
        this.productDesc = page.getByPlaceholder("Product Description")
        this.productPrice = page.getByPlaceholder("Product Price")
        this.colorDropdown = page.locator("select[name=color]")
        this.activeCheckbox = page.locator("input[name=active]")
        this.saveBtn = page.locator("button[type=submit]")
        this.cancelBtn = page.getByText("Cancel")

    }

    async clickAddProduct():Promise<void>
    {
        await this.createPdtButton.click()
    }

    async createProductForm(productID:string,productname:string,prodDesc:string,prodPrice:string,color:string)
    {
        this.enterText(this.productID,productID)
        this.enterText(this.productName,productname)
        this.enterText(this.productDesc,prodDesc)
        this.enterText(this.productPrice,prodPrice)
        this.dropdown(this.colorDropdown,color)
        this.clickElement(this.activeCheckbox)
        this.clickElement(this.saveBtn)
    }
}