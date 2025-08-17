import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Todo extends BaseModel {
  @column({ isPrimary: true })
  declare public id: number

  @column()
  declare title: string // public by default

  @column()
  declare private secret: string // only for internal use

  @column()
  declare protected note: string // for this class and subclasses

  @column()
  declare completed: boolean // Added completed property

  @column.dateTime({ autoCreate: true })
  declare readonly createdAt: DateTime // auto-set, never modified

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime // public and modifiable
}