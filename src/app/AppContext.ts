// src/app/AppContext.ts

import { VisitorInfoService } from './services/visitorinfoservice';



        console.log('AppContext Load');
  
export class AppContext {
    public readonly visitorInfoService: VisitorInfoService;

    constructor() {
        this.visitorInfoService = new VisitorInfoService();
    }

    public async initialize(): Promise<void> {
        const visitorInfo = await this.visitorInfoService.loadVisitorInfo();

        console.log('Información del visitante:', visitorInfo);
    }
}

export const appContext = new AppContext();