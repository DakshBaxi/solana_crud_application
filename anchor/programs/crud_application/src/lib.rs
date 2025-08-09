#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H");

#[program]
pub mod crud_application {
    use super::*;
    pub fn create_journal_entry(ctx:Context<CreateJournalEntry>,title:String,message:String)->Result<()>{
        let journal = &mut ctx.accounts.journal_entry;
        journal.owner = *ctx.accounts.user.key;
        journal.title = title;
        journal.message = message;
        Ok(())
    }
    pub fn update_journal_entry(ctx:Context<UpdateJournalEntry>,message:String,_title:String)->Result<()>{
        let update_journal = &mut ctx.accounts.journal_entry;
        update_journal.message = message;

         Ok(())
    }

    pub fn delete_journal_entry(_ctx:Context<DeleteJournalEntry>,_title:String)->Result<()>{
        Ok(())
    }

}


#[derive(Accounts)]
#[instruction(title:String)]
pub struct  DeleteJournalEntry<'info>{
     #[account(mut)]
    pub user: Signer<'info>,
      #[account(
        mut,
       seeds = [title.as_bytes(),user.key().as_ref()],
        bump,
       close=user,  
    )]
    pub journal_entry : Account<'info,JournalEntry>,
    pub system_program : Program<'info,System>
}


#[derive(Accounts)]
#[instruction(title:String)]
pub struct UpdateJournalEntry<'info>{
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(
        mut,
       seeds = [title.as_bytes(),user.key().as_ref()],
        bump,
        realloc =8+JournalEntry::INIT_SPACE,
        realloc::payer = user,
        realloc::zero = true
    )]
    pub journal_entry : Account<'info,JournalEntry>,
    pub system_program : Program<'info,System>
}


#[derive(Accounts)]
#[instruction(title:String)]
pub struct  CreateJournalEntry<'info>{
    #[account(mut)]
    pub user : Signer<'info>,
    #[account(
        init,
        payer=user,
        space=8+JournalEntry::INIT_SPACE,
        seeds = [title.as_bytes(),user.key().as_ref()],
        bump
    )]
    pub journal_entry : Account<'info,JournalEntry>,
    pub system_program :Program<'info,System>
}


#[account]
#[derive(InitSpace)]
pub struct JournalEntry{
    pub owner: Pubkey,
    #[max_len(50)]
    pub title: String,
    #[max_len(1000)]
    pub message: String
}

