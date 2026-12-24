import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitContactForm } from '@/lib/submitContactForm';

const sample={fullName:'Test',businessType:'Other',email:'test@example.com',phone:'9876543210',message:'Test',bodyText:'Test'};
afterEach(()=>{vi.unstubAllGlobals(); vi.unstubAllEnvs();});

describe('contact provider acknowledgements',()=>{
  it('accepts FormSubmit success encoded as a string',async()=>{
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY','');
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({success:'true'})}));
    await expect(submitContactForm(sample)).resolves.toBeUndefined();
  });
  it('rejects a successful HTTP response without confirmed delivery',async()=>{
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY','');
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({success:'false',message:'Activation required'})}));
    await expect(submitContactForm(sample)).rejects.toThrow('Activation required');
  });
  it('rejects non-JSON responses rather than claiming delivery',async()=>{
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY','');
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>{throw new Error('not JSON')}}));
    await expect(submitContactForm(sample)).rejects.toThrow();
  });
  it('requires successful Web3Forms HTTP and explicit success',async()=>{
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY','test-key');
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false,json:async()=>({success:true})}));
    await expect(submitContactForm(sample)).rejects.toThrow();
  });
});
