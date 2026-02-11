import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DataService {
    private profileUrl = 'assets/data/profile.json';
    private blogsUrl = 'assets/data/blogs.json';
    private teamUrl = 'assets/data/team.json';
    private feedbackUrl = 'assets/data/feedback.json';

    constructor(private http: HttpClient) { }

    getProfile(): Observable<any> {
        return this.http.get(this.profileUrl);
    }

    getBlogs(): Observable<any[]> {
        return this.http.get<any[]>(this.blogsUrl);
    }

    getTeam(): Observable<any[]> {
        return this.http.get<any[]>(this.teamUrl);
    }

    getFeedback(): Observable<any[]> {
        return this.http.get<any[]>(this.feedbackUrl);
    }

    getBlogById(id: number): Observable<any> {
        // In a real scenario, this would be a filtered call or a specific endpoint
        // Here we'll handle finding the specific blog in the component for simplicity
        // or provide a helper if needed.
        return this.http.get<any[]>(this.blogsUrl);
    }
}
