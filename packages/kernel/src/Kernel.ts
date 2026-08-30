import { ServiceCollection, type IServiceProvider } from './container';
import { EventBus } from './events';

export const enum KernelState { Created='Created', Booting='Booting', Running='Running', Stopping='Stopping', Stopped='Stopped', Failed='Failed' }
export interface BootResult { readonly succeeded:boolean; readonly startedAt:Date; readonly durationMs:number; readonly errors:readonly Error[]; }
export interface HealthReport { readonly healthy:boolean; readonly state:KernelState; readonly uptimeMs:number; readonly services:number; readonly timestamp:Date; }
export interface KernelModule { readonly name:string; configure(services:ServiceCollection):void|Promise<void>; }

export class KernelBuilder {
 private readonly services=new ServiceCollection(); private readonly modules:KernelModule[]=[];
 addModule(module:KernelModule){this.modules.push(module);return this;}
 configureServices(configure:(services:ServiceCollection)=>void){configure(this.services);return this;}
 async build(){for(const module of this.modules)await module.configure(this.services);return new Kernel(this.services.buildServiceProvider());}
}

export class Kernel {
 private state=KernelState.Created; private readonly startedAt=new Date();
 constructor(private readonly provider:IServiceProvider){}
 getState(){return this.state;} isRunning(){return this.state===KernelState.Running;}
 async boot():Promise<BootResult>{if(this.state!==KernelState.Created)throw new Error(`Kernel cannot boot from state '${this.state}'.`);const started=new Date();this.state=KernelState.Booting;try{this.provider.get(EventBus);this.state=KernelState.Running;return {succeeded:true,startedAt:started,durationMs:Date.now()-started.getTime(),errors:[]};}catch(error){this.state=KernelState.Failed;return {succeeded:false,startedAt:started,durationMs:Date.now()-started.getTime(),errors:[error as Error]};}}
 async shutdown(){if(this.state===KernelState.Stopped)return;this.state=KernelState.Stopping;this.provider.dispose();this.state=KernelState.Stopped;}
 getHealth():HealthReport{return {healthy:this.isRunning(),state:this.state,uptimeMs:Date.now()-this.startedAt.getTime(),services:0,timestamp:new Date()};}
 getServiceProvider(){return this.provider;}
}

export class KernelEventModule implements KernelModule { readonly name='Kernel.Events'; configure(services:ServiceCollection){services.addSingleton(EventBus,EventBus);} }
