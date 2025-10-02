import { Injectable } from '@angular/core';
import { Heros } from './heros';
import { HEROES } from './mock-heroes';
import { Observable, of } from 'rxjs';
import { Message } from './message';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map, tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class Hero {
  private heroesUrl = 'http://localhost:8080/heroes';  // URL to web api
  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient, private message: Message) { }

  /** GET heroes from the server */
  getHeroes(): Observable<Heros[]> {
    return this.http.get<Heros[]>(this.heroesUrl)
    .pipe(
      tap(_ => this.log('fetched heroes')),
      catchError(this.handleError<Heros[]>('getHeroes', []))
    );
  }

   /** GET hero by id. Return `undefined` when id not found */
  getHeroNo404<Data>(id: number): Observable<Heros> {
    const url = `${this.heroesUrl}/?id=${id}`;
    return this.http.get<Heros[]>(url)
      .pipe(
        map(heroes => heroes[0]), // returns a {0|1} element array
        tap(h => {
          const outcome = h ? 'fetched' : 'did not find';
          this.log(`${outcome} hero id=${id}`);
        }),
        catchError(this.handleError<Heros>(`getHero id=${id}`))
      );
  }


  /** GET hero by id. Will 404 if id not found */
  getHero(id: number): Observable<Heros> {
    const url = `${this.heroesUrl}/${id}`;
    return this.http.get<Heros>(url).pipe(
      tap(_ => this.log(`fetched hero id=${id}`)),
      catchError(this.handleError<Heros>(`getHero id=${id}`))
    );
  }

  private log(message: string) {
    this.message.add(`HeroService: ${message}`);
  } 

  /**
 * Handle Http operation that failed.
 * Let the app continue.
 *
 * @param operation - name of the operation that failed
 * @param result - optional value to return as the observable result
 */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      // TODO: send the error to remote logging infrastructure
      console.error(error); // log to console instead

      // TODO: better job of transforming error for user consumption
      this.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  /** PUT: update the hero on the server */
  updateHero(hero: Heros): Observable<any> {
    return this.http.put(this.heroesUrl, hero, this.httpOptions).pipe(
      tap(_ => this.log(`updated hero id=${hero.id}`)),
      catchError(this.handleError<any>('updateHero'))
    );
  }

  /** POST: add a new hero to the server */
  addHero(hero: Heros): Observable<Heros> {
    return this.http.post<Heros>(this.heroesUrl, hero, this.httpOptions).pipe(
      tap((newHero: Heros) => this.log(`added hero w/ id=${newHero.id}`)),
      catchError(this.handleError<Heros>('addHero'))
    );
  }

  /** DELETE: delete the hero from the server */
  deleteHero(id: number): Observable<Heros> {
    const url = `${this.heroesUrl}/${id}`;

    return this.http.delete<Heros>(url, this.httpOptions).pipe(
      tap(_ => this.log(`deleted hero id=${id}`)),
      catchError(this.handleError<Heros>('deleteHero'))
    );
  }

  /* GET heroes whose name contains search term */
  searchHeroes(term: string): Observable<Heros[]> {
    if (!term.trim()) {
      // if not search term, return empty hero array.
      return of([]);
    }
    return this.http.get<Heros[]>(`${this.heroesUrl}/?name=${term}`).pipe(
      tap(x => x.length ?
         this.log(`found heroes matching "${term}"`) :
         this.log(`no heroes matching "${term}"`)),
      catchError(this.handleError<Heros[]>('searchHeroes', []))
    );
  }
}