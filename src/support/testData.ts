
import testData from '../../data/testData.json';

type UserKey = keyof typeof testData.users;

export interface Credentials {
  username: string;
  password: string;
  expectedError?: string;
}

export interface LoginValidationCase {
  username: string;
  password: string;
  expectedError: string;
}

export interface CheckoutValidationCase {
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedError: string;
}

export interface SortOption {
  option: string;
  direction: 'ascending' | 'descending';
}
export interface creds{
  username: string;
  password: string;
}
export interface angularcreds{
  name: string;
  email: string;
  password:string;
}
export interface FooterLink {
  icon: string;
  url: string;
}
export interface ProductDetails {
  name:string;
  description: string;
  price: string;
}
interface TestDataShape {
  users: Record<string, Credentials>;
  productsinfo: Record<string, ProductDetails>;
  checkoutInfo: { valid: { firstName: string; lastName: string; postalCode: string } };
  loginSuccessUsers: string[];
  creds: {username:string,password:string};
  angularcreds: {name:string,email:string,password:string};
  loginValidationCases: LoginValidationCase[];
  checkoutValidationCases: CheckoutValidationCase[];
  sortOptions: SortOption[];
  footerLinks: FooterLink[];
}

const data = testData as unknown as TestDataShape;


export function getUser(key:string) {

  if (!(key in data.users)) {
        throw new Error(
            `No user found in data/testData.json for key "${key}"`
        );
    }
  const td = data.users[key as UserKey];
  if (!td.password) {
        throw new Error(
            `User "${key}" does not have a password`
        );
    } 
    return td;
}

export function getCreds(){
const td = data.creds;
return td;

}

export function getangularcreds(){
  const td = data.angularcreds;
  return td;
}

export function getExpectedLoginError(key: string): string {
  const entry = data.users[key];
  if (!entry?.expectedError) {
    throw new Error(
      `No expectedError found in data/testData.json for user "${key}".`
    );
  }
  return entry.expectedError;
}

/*export function getProduct(key: string): string {
  const product = data.products[key];
  if (!product) {
    throw new Error(`No product found in data/testData.json for key "${key}"`);
  }
  return product;
}*/

export function getProductDetails(name: string) {
  const entry = data.productsinfo[name];
  if (!entry) {
    throw new Error(
      `No product found in data/testData.json for "${name}".`
    );
  }
  return entry;
}


export function getCheckoutInfo(): { firstName: string; lastName: string; postalCode: string } {
  return data.checkoutInfo.valid;
}

export function getLoginSuccessUsers(): string[] {
  return data.loginSuccessUsers;
}

export function getLoginValidationCases(): LoginValidationCase[] {
  return data.loginValidationCases;
}

export function getCheckoutValidationCases(): CheckoutValidationCase[] {
  return data.checkoutValidationCases;
}

export function getSortOptions(): SortOption[] {
  return data.sortOptions;
}

export function getFooterLinks(): FooterLink[] {
  return data.footerLinks;
}
