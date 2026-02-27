import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingRequest {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface Testimonial {
    id: bigint;
    clientName: string;
    quote: string;
    imageUrl: string;
    clientTitle: string;
}
export interface CaseStudy {
    id: bigint;
    result: string;
    clientName: string;
    strategy: string;
    revenueIncrease: string;
    roasMultiplier: string;
    problem: string;
    industry: string;
}
export interface backendInterface {
    addCaseStudy(clientName: string, industry: string, problem: string, strategy: string, result: string, roasMultiplier: string, revenueIncrease: string): Promise<void>;
    addTestimonial(clientName: string, clientTitle: string, quote: string, imageUrl: string): Promise<void>;
    getBookingRequests(): Promise<Array<BookingRequest>>;
    getCaseStudies(): Promise<Array<CaseStudy>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    submitBookingRequest(name: string, email: string, phone: string, message: string): Promise<void>;
}
