// src/app/services/VisitorInfoService.ts

export interface VisitorInfo {
    ip: string | null;
    language: string;
    languages: readonly string[];
    timezone: string;
    country?: string | null;
    city?: string | null;
    userAgent: string;
}

export class VisitorInfoService {
    private visitorInfo: VisitorInfo | null = null;

    public async loadVisitorInfo(): Promise<VisitorInfo> {
        const language = navigator.language || 'unknown';
        const languages = navigator.languages || [];
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown';
        const userAgent = navigator.userAgent;

        let ip: string | null = null;
        let country: string | null = null;
        let city: string | null = null;

        try {
            const response = await fetch('https://ipapi.co/json/');

            if (!response.ok) {
                throw new Error('No se pudo obtener información de IP');
            }

            const data = await response.json();

            ip = data.ip ?? null;
            country = data.country_name ?? null;
            city = data.city ?? null;

        } catch (error) {
            console.warn('VisitorInfoService error:', error);
        }

        this.visitorInfo = {
            ip,
            language,
            languages,
            timezone,
            country,
            city,
            userAgent,
        };

        return this.visitorInfo;
    }

    public getVisitorInfo(): VisitorInfo | null {
        return this.visitorInfo;
    }

    public getLanguage(): string {
        return this.visitorInfo?.language ?? navigator.language ?? 'unknown';
    }

    public getIp(): string | null {
        return this.visitorInfo?.ip ?? null;
    }

    public getCountry(): string | null {
        return this.visitorInfo?.country ?? null;
    }

    public isSpanishLanguage(): boolean {
        return this.getLanguage().toLowerCase().startsWith('es');
    }

    public isEnglishLanguage(): boolean {
        return this.getLanguage().toLowerCase().startsWith('en');
    }
}