
export interface AlertsData {
    buttonIndex: number;
    action: 'accept' | 'dismiss' | 'prompt';
    promptText?: string;
    expectedResult: string;
}
