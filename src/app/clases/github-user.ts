export interface GithubUser {
    login: string;
    name: string;
    avatar_url: string;
    bio: string | null;
    location: string | null;
    company: string | null;
    blog: string;
    html_url: string;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
 }