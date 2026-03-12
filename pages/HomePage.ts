import{test,expect, Locator, Page} from "@playwright/test"
import { playwrightGenerics } from "../utils/playwrightGenerics"

class HomePage extends playwrightGenerics
{ 
    readonly usersEle:Locator
    readonly productEle:Locator

    constructor(page:Page)
    {
        super();
        this.usersEle=page.getByText("Users")
        this.productEle=page.getByText("Products")
    }

    async clickuser()
    {
        await this.clickElement(this.usersEle)
    }

    async clickproducts()
    {
        await this.clickElement(this.productEle)
    }



}