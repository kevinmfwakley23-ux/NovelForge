export const enum ServiceLifetime { Singleton='Singleton', Scoped='Scoped', Transient='Transient' }
export type Constructor<T> = abstract new (...args: any[]) => T;
export type ServiceIdentifier<T=unknown> = Constructor<T> | symbol | string;

export interface ServiceDescriptor<T=unknown> {
  readonly service: ServiceIdentifier<T>;
  readonly implementation?: Constructor<T>;
  readonly factory?: (provider: IServiceProvider) => T;
  readonly instance?: T;
  readonly lifetime: ServiceLifetime;
}

export interface IServiceProvider {
  get<T>(service: ServiceIdentifier<T>): T;
  tryGet<T>(service: ServiceIdentifier<T>): T | undefined;
  createScope(): IServiceProvider;
  dispose(): void;
}

export interface IServiceCollection {
  addSingleton<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>): this;
  addSingletonInstance<T>(service: ServiceIdentifier<T>, instance: T): this;
  addScoped<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>): this;
  addTransient<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>): this;
  addFactory<T>(service: ServiceIdentifier<T>, factory: (provider: IServiceProvider) => T, lifetime?: ServiceLifetime): this;
  buildServiceProvider(): IServiceProvider;
}

export class DuplicateRegistrationError extends Error {
  constructor(service: string) { super(`Service '${service}' has already been registered.`); this.name='DuplicateRegistrationError'; }
}
export class ServiceNotFoundError extends Error {
  constructor(service: string) { super(`Service '${service}' is not registered.`); this.name='ServiceNotFoundError'; }
}

export class ServiceCollection implements IServiceCollection {
  private readonly descriptors = new Map<ServiceIdentifier, ServiceDescriptor>();
  private register<T>(descriptor: ServiceDescriptor<T>): this {
    if (this.descriptors.has(descriptor.service)) throw new DuplicateRegistrationError(String(descriptor.service));
    this.descriptors.set(descriptor.service, Object.freeze(descriptor)); return this;
  }
  addSingleton<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>) { return this.register({service,implementation,lifetime:ServiceLifetime.Singleton}); }
  addSingletonInstance<T>(service: ServiceIdentifier<T>, instance: T) { return this.register({service,instance,lifetime:ServiceLifetime.Singleton}); }
  addScoped<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>) { return this.register({service,implementation,lifetime:ServiceLifetime.Scoped}); }
  addTransient<T>(service: ServiceIdentifier<T>, implementation: Constructor<T>) { return this.register({service,implementation,lifetime:ServiceLifetime.Transient}); }
  addFactory<T>(service: ServiceIdentifier<T>, factory: (provider:IServiceProvider)=>T, lifetime=ServiceLifetime.Transient) { return this.register({service,factory,lifetime}); }
  buildServiceProvider(): IServiceProvider { return new ServiceProvider([...this.descriptors.values()]); }
}

class Scope { private readonly values=new Map<ServiceIdentifier,unknown>(); get<T>(key:ServiceIdentifier<T>){return this.values.get(key) as T|undefined;} set<T>(key:ServiceIdentifier<T>,value:T){this.values.set(key,value);} clear(){this.values.clear();} }

class ServiceProvider implements IServiceProvider {
  private readonly descriptors: ReadonlyMap<ServiceIdentifier,ServiceDescriptor>;
  private readonly singleton = new Scope();
  constructor(descriptors: readonly ServiceDescriptor[], private readonly scope = new Scope()) { this.descriptors=new Map(descriptors.map(d=>[d.service,d])); }
  get<T>(service:ServiceIdentifier<T>):T { return this.resolve(service,[]); }
  tryGet<T>(service:ServiceIdentifier<T>):T|undefined { try{return this.get(service);}catch{return undefined;} }
  createScope():IServiceProvider { return new ServiceProvider([...this.descriptors.values()]); }
  dispose(){this.scope.clear();this.singleton.clear();}
  private resolve<T>(service:ServiceIdentifier<T>, stack:ServiceIdentifier[]):T {
    const descriptor=this.descriptors.get(service); if(!descriptor) throw new ServiceNotFoundError(String(service));
    if(stack.includes(service)) throw new Error(`Circular dependency detected: ${[...stack,service].map(String).join(' -> ')}`);
    const existing = descriptor.lifetime===ServiceLifetime.Singleton ? this.singleton.get(service) : descriptor.lifetime===ServiceLifetime.Scoped ? this.scope.get(service) : undefined;
    if(existing!==undefined) return existing as T;
    let value:T;
    if(descriptor.instance!==undefined) value=descriptor.instance as T;
    else if(descriptor.factory) value=descriptor.factory(this);
    else if(descriptor.implementation) value=new descriptor.implementation();
    else throw new Error(`Unable to instantiate '${String(service)}'.`);
    if(descriptor.lifetime===ServiceLifetime.Singleton)this.singleton.set(service,value);
    if(descriptor.lifetime===ServiceLifetime.Scoped)this.scope.set(service,value);
    return value;
  }
}
