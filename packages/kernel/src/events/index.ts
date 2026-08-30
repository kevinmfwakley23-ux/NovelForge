import { randomUUID } from 'node:crypto';

export interface IEvent<T=unknown> { readonly id:string; readonly name:string; readonly version:number; readonly occurredOn:Date; readonly payload:Readonly<T>; }
export interface EventMetadata { readonly correlationId?:string; readonly causationId?:string; readonly userId?:string; readonly tags?:Readonly<Record<string,string>>; }
export interface EventEnvelope<T=unknown> { readonly event:IEvent<T>; readonly metadata:EventMetadata; readonly publishedAt:Date; }
export interface EventHandler<T=unknown> { handle(event:IEvent<T>):Promise<void>|void; }
export interface EventStore { append<T>(envelope:EventEnvelope<T>):Promise<void>; all():Promise<readonly EventEnvelope[]>; clear():Promise<void>; }

export class InMemoryEventStore implements EventStore {
 private readonly events:EventEnvelope[]=[];
 async append<T>(envelope:EventEnvelope<T>){this.events.push(envelope);}
 async all(){return [...this.events];}
 async clear(){this.events.length=0;}
}

export interface EventBusOptions { readonly captureHistory:boolean; }
export const DefaultEventBusOptions:EventBusOptions=Object.freeze({captureHistory:true});

export class EventBus {
 private readonly handlers=new Map<string,EventHandler[]>();
 constructor(private readonly store:EventStore=new InMemoryEventStore(), private readonly options=DefaultEventBusOptions){}
 subscribe<T>(name:string,handler:EventHandler<T>){const list=this.handlers.get(name)??[];list.push(handler as EventHandler);this.handlers.set(name,list);return()=>this.unsubscribe(name,handler);}
 unsubscribe<T>(name:string,handler:EventHandler<T>){const list=this.handlers.get(name);if(list)this.handlers.set(name,list.filter(h=>h!==handler));}
 async publish<T>(event:IEvent<T>,metadata:EventMetadata={}){const envelope={event,metadata,publishedAt:new Date()};if(this.options.captureHistory)await this.store.append(envelope);for(const handler of this.handlers.get(event.name)??[])await handler.handle(event);}
 async publishMany<T>(events:readonly IEvent<T>[]){for(const event of events)await this.publish(event);}
 history(){return this.store.all();}
}

export function createEvent<T>(name:string,payload:T,version=1):IEvent<T>{return {id:randomUUID(),name,version,occurredOn:new Date(),payload:Object.freeze({...payload})};}
