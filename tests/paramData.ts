import { test as base } from '@playwright/test';
export type testOption={
    username: string
}
export const test=base.extend<testOption>({
    username:['standard_user',{option:true} ]
})