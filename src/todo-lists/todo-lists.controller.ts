import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { TodoListsService } from './todo-lists.service';


@Controller('todo-lists')
export class TodoListsController {
  constructor(private readonly todoListsService: TodoListsService) {}

  @Get()
  getTodoLists() {
    return this.todoListsService.findAll();
  }
}
